import List "mo:core/List";

actor {
  type ContactMessage = {
    name : Text;
    phoneNumber : Text;
    message : Text;
  };

  let contactMessages = List.empty<ContactMessage>();

  public shared({ caller }) func submitContactMessage(name : Text, number : Text, message : Text) : async () {
    let newContact : ContactMessage = {
      name;
      phoneNumber = number;
      message;
    };
    contactMessages.add(newContact);
  };

  public query ({ caller }) func viewContactMessages() : async [ContactMessage] {
    contactMessages.toArray();
  };
};
