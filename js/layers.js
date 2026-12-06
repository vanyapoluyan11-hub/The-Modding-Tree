addLayer("p", {
    name: "???",
    resource: "dddd",
    startData() { return {                  // startData is a function that returns default data for a layer. 
        unlocked: true,                     // You can add more variables here to add them to your layer.
        points: new Decimal(0),   
        customCounter: new Decimal(0),          // "points" is the internal name for the main resource of the layer.
    }},

    color: "#ff0000",                       // The color for this layer, which affects many elements.
    resource: "prestige points",            // The name of this layer's main prestige resource.
    row: 0,                                 // The row this layer is on (0 is the first row).

    baseResource: "points",                 // The name of the resource your prestige gain is based on.
    baseAmount() { return player.points },  // A function to return the current amount of baseResource.

    requires: new Decimal(10),              // The amount of the base needed to  gain 1 of the prestige currency.
                                            // Also the amount required to unlock the layer.

    type: "normal",                         // Determines the formula used for calculating prestige currency.
    exponent: 0.5,                          // "normal" prestige gain is (currency^exponent).

   upgrades: {
  11: {
    title: "0.95",
    description: "0.95x.",
    cost: new Decimal(1),
    effect() {
      return new Decimal(0.95);
    },
    effectDisplay() {
      return format(this.effect()) + "x";
    },
  },
  12: {
    title: "0.95 x2!",
    description: "Опять 0.95x.",
    cost: new Decimal(2),
    effect() {
      return new Decimal(0.95);
    },
    effectDisplay() {
      return format(this.effect()) + "x";
    },
  },
  13: {
    title: "0.95 x3!",
    description: "Опять 0.95x.",
    cost: new Decimal(3),
    effect() {
      return new Decimal(0.95);
    },
    effectDisplay() {
      return format(this.effect()) + "x";
    },
  },
  14: {
    title: "0.95 x4!!",
    description: "Опять 0.95x.",
    cost: new Decimal(4),
    effect() {
      return new Decimal(0.95);
    },
    effectDisplay() {
      return format(this.effect()) + "x";
    },
  },
  15: {
    title: "0.95 x5!!!",
    description: "Опять 0.95x.",
    cost: new Decimal(5),
    effect() {
      return new Decimal(0.95);
    },
    effectDisplay() {
      return format(this.effect()) + "x";
    },
  },
},

    gainMult() {                            // Returns your multiplier to your gain of the prestige resource.
        return new Decimal(1)               // Factor in any bonuses multiplying gain here.
    },
    gainExp() {                             // Returns your exponent to your gain of the prestige resource.
        return new Decimal(1)
    },

    layerShown() { return true }            // Returns a bool for if this layer's node should be visible in the tree.

})