import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import Iter "mo:core/Iter";
import List "mo:core/List";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Management
  public type UserProfile = {
    name : Text;
    studentClass : ?Nat; // Optional: which class the student is in
    preferredMedium : ?Medium; // Optional: preferred language medium
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Content Types
  type Medium = {
    #hindi;
    #english;
  };

  module Medium {
    public func compare(medium1 : Medium, medium2 : Medium) : Order.Order {
      switch (medium1, medium2) {
        case (#english, #hindi) { #less };
        case (#hindi, #english) { #greater };
        case (_) { #equal };
      };
    };
  };

  type ContentType = {
    #notes;
    #solutions;
    #sample_paper;
    #video;
  };

  module ContentType {
    public func compare(type1 : ContentType, type2 : ContentType) : Order.Order {
      switch (type1, type2) {
        case (#notes, #solutions) { #less };
        case (#solutions, #notes) { #greater };
        case (#sample_paper, #video) { #less };
        case (#video, #sample_paper) { #greater };
        case (#notes, _) { #less };
        case (#solutions, #sample_paper) { #less };
        case (#sample_paper, #notes) { #greater };
        case (#video, _) { #greater };
        case (_) { #equal };
      };
    };
  };

  type Chapter = {
    id : Nat;
    name : Text;
    medium : Medium;
    contentType : ContentType;
    content : Text;
    teacher : Text;
    videoUrl : Text;
    class_ : Nat;
    subject : Text;
  };

  module Chapter {
    public func compare(chapter1 : Chapter, chapter2 : Chapter) : Order.Order {
      Text.compare(chapter1.name, chapter2.name);
    };

    public func compareByClass(chapter1 : Chapter, chapter2 : Chapter) : Order.Order {
      switch (Nat.compare(chapter1.class_, chapter2.class_)) {
        case (#equal) { Text.compare(chapter1.name, chapter2.name) };
        case (order) { order };
      };
    };

    public func compareBySubject(chapter1 : Chapter, chapter2 : Chapter) : Order.Order {
      switch (Text.compare(chapter1.subject, chapter2.subject)) {
        case (#equal) { Text.compare(chapter1.name, chapter2.name) };
        case (order) { order };
      };
    };
  };

  let chapters = Map.empty<Nat, Chapter>();
  var nextChapterId = 0;

  // Admin-only: Add or edit chapter content
  public shared ({ caller }) func addChapter(
    chapterId : ?Nat,
    name : Text,
    medium : Medium,
    contentType : ContentType,
    content : Text,
    teacher : Text,
    videoUrl : Text,
    class_ : Nat,
    subject : Text,
  ) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add or edit content");
    };

    let id = switch (chapterId) {
      case (null) {
        let currentId = nextChapterId;
        nextChapterId += 1;
        currentId;
      };
      case (?id) { id };
    };

    let chapter : Chapter = {
      id;
      name;
      medium;
      contentType;
      content;
      teacher;
      videoUrl;
      class_;
      subject;
    };

    chapters.add(id, chapter);
    id;
  };

  // User-only: Students can read chapters by class
  public query ({ caller }) func getChaptersByClass(class_ : Nat) : async [Chapter] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view content");
    };
    chapters.values().toArray().filter(func(chapter) { chapter.class_ == class_ }).sort();
  };

  // User-only: Students can read chapters by subject
  public query ({ caller }) func getChaptersBySubject(subject : Text) : async [Chapter] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view content");
    };
    chapters.values().toArray().filter(func(chapter) { chapter.subject == subject }).sort();
  };

  // User-only: Students can read chapters by medium
  public query ({ caller }) func getChaptersByMedium(medium : Medium) : async [Chapter] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view content");
    };
    chapters.values().toArray().filter(func(chapter) { Medium.compare(chapter.medium, medium) == #equal }).sort();
  };

  // User-only: Students can read a specific chapter
  public query ({ caller }) func getChapter(id : Nat) : async ?Chapter {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view content");
    };
    chapters.get(id);
  };

  // Admin-only: Seed initial data
  public shared ({ caller }) func seedData() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can seed data");
    };

    ignore await addChapter(
      null,
      "Numbers",
      #english,
      #notes,
      "This is the numbers chapter notes.",
      "Mr Jammy",
      "https://video.com/numbers",
      1,
      "Maths",
    );

    ignore await addChapter(
      null,
      "संख्या",
      #hindi,
      #notes,
      "यह संख्या अध्याय के नोट्स हैं।",
      "Pushpendra Sir",
      "https://video.com/sankhya",
      1,
      "Maths",
    );

    ignore await addChapter(
      null,
      "Grammar",
      #english,
      #notes,
      "English grammar chapter notes.",
      "Ms Shalini",
      "https://video.com/grammar",
      1,
      "English",
    );

    ignore await addChapter(
      null,
      "वाक्य रचना",
      #hindi,
      #notes,
      "हिंदी व्याकरण अध्याय के नोट्स।",
      "Ms Shalini",
      "https://video.com/vaakyarachana",
      2,
      "Hindi",
    );

    ignore await addChapter(
      null,
      "Climate",
      #english,
      #notes,
      "This is the geography chapter on climate.",
      "Pushpendra Sir",
      "https://video.com/climate",
      10,
      "Geography",
    );
  };
};
