import Map "mo:core/Map";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  var nextRequestId : Nat = 1;
  let requests = Map.empty<Nat, QuoteRequest.QuoteRequest>();

  // Prefabricated authorization component
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  module Product {
    public type Product = {
      #epeFoamBag;
      #seat;
      #helmet;
      #puFoamProtector;
      #eptSealer;
      #bubbleBag;
      #epBox;
      #evaPad;
      #evaBox;
    };

    public func compare(p1 : Product, p2 : Product) : Order.Order {
      switch (p1, p2) {
        case (#bubbleBag, _) { #less };
        case (_, #bubbleBag) { #greater };
        case (#epeFoamBag, _) { #less };
        case (_, #epeFoamBag) { #greater };
        case (#epBox, _) { #less };
        case (_, #epBox) { #greater };
        case (#eptSealer, _) { #less };
        case (_, #eptSealer) { #greater };
        case (#evaBox, _) { #less };
        case (_, #evaBox) { #greater };
        case (#evaPad, _) { #less };
        case (_, #evaPad) { #greater };
        case (#helmet, _) { #less };
        case (_, #helmet) { #greater };
        case (#puFoamProtector, _) { #less };
        case (_, #puFoamProtector) { #greater };
        case (#seat, _) { #less };
        case (_, #seat) { #greater };
      };
    };

    public func toText(product : Product) : Text {
      switch (product) {
        case (#bubbleBag) { "Bubble Bag" };
        case (#epeFoamBag) { "EPE Foam Bag 18*25 EI0805WHI008" };
        case (#epBox) { "EP Box" };
        case (#eptSealer) { "EPT Sealer" };
        case (#evaBox) { "Eva Box" };
        case (#evaPad) { "Eva Pad" };
        case (#helmet) { "Helmet" };
        case (#puFoamProtector) { "PU Foam Protector" };
        case (#seat) { "Seat" };
      };
    };
  };

  module QuoteRequest {
    public type QuoteRequest = {
      id : Nat;
      timestamp : Time.Time;
      name : Text;
      companyName : Text;
      email : Text;
      phone : Text;
      product : Product.Product;
      quantity : Nat;
      message : Text;
    };

    public func compare(qr1 : QuoteRequest, qr2 : QuoteRequest) : Order.Order {
      Nat.compare(qr1.id, qr2.id);
    };
  };

  public query ({ caller }) func getProducts() : async [Product.Product] {
    [
      #epeFoamBag,
      #seat,
      #helmet,
      #puFoamProtector,
      #eptSealer,
      #bubbleBag,
      #epBox,
      #evaPad,
      #evaBox,
    ];
  };

  public shared ({ caller }) func submitQuoteRequest(name : Text, companyName : Text, email : Text, phone : Text, product : Product.Product, quantity : Nat, message : Text) : async Nat {
    let requestId = nextRequestId;
    nextRequestId += 1;

    let newRequest : QuoteRequest.QuoteRequest = {
      id = requestId;
      timestamp = Time.now();
      name;
      companyName;
      email;
      phone;
      product;
      quantity;
      message;
    };

    requests.add(requestId, newRequest);
    requestId;
  };

  public query ({ caller }) func getAllQuoteRequests() : async [QuoteRequest.QuoteRequest] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all quote requests");
    };

    if (requests.isEmpty()) {
      return [];
    };

    requests.values().toArray();
  };
};
