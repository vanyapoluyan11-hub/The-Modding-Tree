addLayer("p", {
    name: "???",
    resource: "degradation",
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
        title: "ddd",
        description: "0.95",
        cost: new Decimal(1),
        effect() {
            return new Decimal(0.95);
        },
        effectDisplay() {
            return format(this.effect()) + "x";
        },
    },
    12: {
        title: "ddd",
        description: "0.95",
        cost: new Decimal(1),
        effect() {
            return new Decimal(0.95);
        },
        effectDisplay() {
            return format(this.effect()) + "x";
        },
    },
    13: {
        title: "ddd",
        description: "0.95",
        cost: new Decimal(1),
        effect() {
            return new Decimal(0.95);
        },
        effectDisplay() {
            return format(this.effect()) + "x";
        },
    },
    14: {
        title: "ddd",
        description: "0.95",
        cost: new Decimal(1),
        effect() {
            return new Decimal(0.95);
        },
        effectDisplay() {
            return format(this.effect()) + "x";
        },
    },
    15: {
        title: "ddd",
        description: "0.95",
        cost: new Decimal(1),
        effect() {
            return new Decimal(0.95);
        },
        effectDisplay() {
            return format(this.effect()) + "x";
        },
        onPurchase() {
            player.b.unlocked = true;
        }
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

addLayer("b", {
    name: "???",
    symbol: ":(",
    position: 1,
    row: 1,
    color: "#af0505",
    resource: "нуль",
    baseResource: "prestige points",
    baseAmount() { 
        return player.p.points 
    },
    requires: new Decimal(10),
    type: "normal",
    exponent: 0.5,

    milestones: {
    0: {
        requirementDescription: "1 нуль",
        mult() {
            return new Decimal(0.95).pow(player[this.layer].points);
        },
        effectDescription() {
            return "Умножает прирост в " + format(this.mult()) + "x.";
        },
        done() {
            return player[this.layer].points.gte(1);
        },
    },
},

    startData() { return {
        unlocked: false,
        points: new Decimal(0),
        best: new Decimal(0),
    }},

    layerShown() {
        return player[this.layer].unlocked;
    },
})