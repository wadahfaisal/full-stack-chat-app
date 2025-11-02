"use client";
import useSendMessage from "@/hooks/useSendMessage";

interface ChatInputProps {
  chatPartner: User;
  chatId: string;
}

const ChatInput = ({ chatPartner, chatId }: ChatInputProps) => {
  const {
    handleSendMessage,
    textAreaRef,
    handleEnterKey,
    inputValue,
    setInputValue,
    isLoading,
  } = useSendMessage(chatId);

  return (
    <div className="join p-4 mb-2 sm:mb-0">
      <textarea
        className="textarea join-item text-sm textarea-xs w-full bg-base-300 resize-none"
        placeholder={`Message ${chatPartner?.name.split(" ")[0]}`}
        value={inputValue}
        onKeyDown={(e) => handleEnterKey(e)}
        onChange={(e) => setInputValue(e.target.value)}
        ref={textAreaRef}
      ></textarea>
      <button
        className="btn h-auto btn-primary join-item lg:w-24 outline-primary"
        onClick={handleSendMessage}
        disabled={isLoading}
      >
        {isLoading ? (
          <span className="loading loading-spinner loading-sm"></span>
        ) : (
          "Send"
        )}
      </button>
    </div>
  );
};

export default ChatInput;
