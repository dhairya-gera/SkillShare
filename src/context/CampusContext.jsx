import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  loadCampus,
  readCampus,
  updateCampus,
  watchCampus,
} from "../data/campus";
import {
  STARTING_CREDITS,
  HELP_COST,
  HELP_REWARD,
  MIN_CASHOUT,
  creditsToRupees,
  maskUpi,
} from "../data/credits";
import ConfirmDialog from "../components/ConfirmDialog";
import { useAuth } from "./AuthContext";
import { useToast } from "./ToastContext";

const CampusContext = createContext(null);
const EMPTY = [];
const SUCCESS = { ok: true };

function failure(error) {
  return { ok: false, error };
}

function hasConnected(post, userId) {
  return post.participants.some((person) => person.userId === userId);
}

function addTransaction(user, type, credits, note, rupees) {
  const transaction = {
    id: crypto.randomUUID(),
    date: new Date().toISOString(),
    type,
    credits,
    note,
    rupees,
  };

  user.transactions = [transaction, ...user.transactions].slice(0, 50);
}

function changeConnection(campus, user, postId, cancel) {
  const post = campus.posts.find((item) => item.id === postId);

  if (!post) return failure("This post is no longer available.");
  if (post.ownerId === user.id) {
    return failure("You can't connect with your own post.");
  }

  if (hasConnected(post, user.id) !== cancel) return SUCCESS;

  const takingHelp = post.type === "Offering Help";
  const amount = takingHelp ? HELP_COST : HELP_REWARD;
  const change = takingHelp ? -amount : amount;
  const newBalance = user.credits + (cancel ? -change : change);

  if (newBalance < 0) {
    return failure(
      cancel
        ? "You can't cancel this because you already used the credits you earned from it."
        : "Not enough credits to take this help.",
    );
  }

  user.credits = newBalance;

  if (cancel) {
    post.participants = post.participants.filter(
      (person) => person.userId !== user.id,
    );
    const type = takingHelp ? "refunded" : "reversed";
    const note = takingHelp ? "Cancelled help from " : "Cancelled offer to ";
    addTransaction(user, type, amount, note + post.name);

    const message = takingHelp
      ? `Request cancelled. ${amount} credits refunded.`
      : `Offer cancelled. ${amount} credits removed.`;
    return { ok: true, message };
  }

  post.participants.push({ userId: user.id, name: user.name });
  const type = takingHelp ? "spent" : "earned";
  const note = takingHelp ? "Took help from " : "Offered help to ";
  addTransaction(user, type, amount, note + post.name);

  const message = takingHelp
    ? `Request sent to ${post.name}.`
    : `You earned +${amount} credits.`;
  return { ok: true, message };
}

export function CampusProvider({ children }) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const userId = user?.id;

  const [campus, setCampus] = useState(readCampus);
  const [loadError, setLoadError] = useState("");
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [pendingCancel, setPendingCancel] = useState(null);

  const ready = Boolean(campus);
  const posts = campus?.posts ?? EMPTY;
  const account = campus?.users.find((person) => person.id === userId);
  const credits = account?.credits ?? STARTING_CREDITS;
  const savedPosts = account?.savedPosts ?? EMPTY;
  const transactions = account?.transactions ?? EMPTY;

  const connections = useMemo(() => {
    if (!userId) return EMPTY;
    return posts
      .filter((post) => hasConnected(post, userId))
      .map((post) => post.id);
  }, [posts, userId]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      try {
        await loadCampus(controller.signal);
        if (!controller.signal.aborted) setCampus(readCampus());
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("Unable to load SkillShare posts.", error);
        setLoadError("Campus posts couldn't load. Please try again.");
      }
    }

    const stopWatching = watchCampus((data) => {
      setCampus(data);
      setLoadError("");
      if (!data) void loadPosts();
    });

    void loadPosts();

    return () => {
      controller.abort();
      stopWatching();
    };
  }, [loadAttempt]);

  const retryLoad = useCallback(() => {
    setLoadError("");
    setLoadAttempt((attempt) => attempt + 1);
  }, []);

  const changeMyData = useCallback(
    async (change, notify = false) => {
      const result = await updateCampus((data) => {
        const currentUser = data.users.find((person) => person.id === userId);
        if (!currentUser) return failure("Please log in again.");
        return change(data, currentUser);
      }, setCampus);

      if (notify) {
        if (!result.ok) showToast(result.error, "error");
        else if (result.message) showToast(result.message);
      }

      return result;
    },
    [userId, showToast],
  );

  const handleConnection = useCallback(
    (postId, cancel = false) => {
      return changeMyData(
        (data, currentUser) =>
          changeConnection(data, currentUser, postId, cancel),
        true,
      );
    },
    [changeMyData],
  );

  const handleSave = useCallback(
    (postId) => {
      return changeMyData((data, currentUser) => {
        if (!data.posts.some((post) => post.id === postId)) {
          return failure("This post is no longer available.");
        }

        const saved = currentUser.savedPosts;
        currentUser.savedPosts = saved.includes(postId)
          ? saved.filter((id) => id !== postId)
          : [...saved, postId];

        return SUCCESS;
      }, true);
    },
    [changeMyData],
  );

  const handleCreatePost = useCallback(
    (postData) => {
      return changeMyData((data, currentUser) => {
        data.posts.unshift({
          ...postData,
          id: crypto.randomUUID(),
          name: currentUser.name,
          branch: "BTech CSE",
          ownerId: currentUser.id,
          participants: [],
        });
        return SUCCESS;
      });
    },
    [changeMyData],
  );

  const handleDeletePost = useCallback(
    (postId) => {
      return changeMyData((data, currentUser) => {
        const post = data.posts.find((item) => item.id === postId);
        if (!post) return SUCCESS;
        if (post.ownerId !== currentUser.id) {
          return failure("Only the author can delete this post.");
        }

        data.posts = data.posts.filter((item) => item.id !== postId);
        for (const person of data.users) {
          person.savedPosts = person.savedPosts.filter((id) => id !== postId);
        }

        return SUCCESS;
      }, true);
    },
    [changeMyData],
  );

  const handleCashout = useCallback(
    (amount, upiId) => {
      return changeMyData((_, currentUser) => {
        if (
          !Number.isInteger(amount) ||
          amount < MIN_CASHOUT ||
          amount > currentUser.credits
        ) {
          return failure("Invalid cash-out amount.");
        }

        const rupees = creditsToRupees(amount);
        currentUser.credits -= amount;
        addTransaction(
          currentUser,
          "cashout",
          amount,
          "Cash out to " + maskUpi(upiId),
          rupees,
        );
        return { ok: true, rupees, balance: currentUser.credits };
      });
    },
    [changeMyData],
  );

  const onConnect = useCallback(
    (post) => handleConnection(post.id),
    [handleConnection],
  );
  const onCancel = useCallback((post) => setPendingCancel(post.id), []);

  const value = useMemo(
    () => ({
      ready,
      loadError,
      retryLoad,
      posts,
      savedPosts,
      connections,
      credits,
      transactions,
      handleConnection,
      onConnect,
      onCancel,
      handleSave,
      handleCreatePost,
      handleDeletePost,
      handleCashout,
    }),
    [
      ready,
      loadError,
      retryLoad,
      posts,
      savedPosts,
      connections,
      credits,
      transactions,
      handleConnection,
      onConnect,
      onCancel,
      handleSave,
      handleCreatePost,
      handleDeletePost,
      handleCashout,
    ],
  );

  return (
    <CampusContext.Provider value={value}>
      {children}
      {pendingCancel !== null && user && (
        <ConfirmDialog
          onClose={() => setPendingCancel(null)}
          onConfirm={() => {
            setPendingCancel(null);
            void handleConnection(pendingCancel, true);
          }}
        />
      )}
    </CampusContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components -- Keep the hook beside its provider.
export function useCampus() {
  return useContext(CampusContext);
}
