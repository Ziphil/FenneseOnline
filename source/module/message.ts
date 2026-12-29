//


export type Locale = string;
export type Messages = Record<string, string>;
export type MessageInventory = Record<Locale, Messages | (() => Messages | Promise<Messages>)>;

export async function getMessages(messageInventory: MessageInventory, locale: Locale): Promise<Messages> {
  const messages = messageInventory[locale];
  if (messages !== undefined && typeof messages === "function") {
    return await messages();
  } else if (messages !== undefined) {
    return messages;
  } else {
    return {};
  }
}
