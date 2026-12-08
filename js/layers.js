addLayer("p", {
    name: "???",
    symbol: "!",
    resource: "сигнал",
    startData() {
    return {
        unlocked: true,
        points: new Decimal(0),
        upgrades: [],
    };
},

    color: "#ff0000",                       // The color for this layer, which affects many elements.            // The name of this layer's main prestige resource.
    row: 0,                                 // The row this layer is on (0 is the first row).

    baseResource: "деградация",                 // The name of the resource your prestige gain is based on.
    baseAmount() { return player.points },  // A function to return the current amount of baseResource.

    requires: new Decimal(10),              // The amount of the base needed to  gain 1 of the prestige currency.
                                            // Also the amount required to unlock the layer.

    type: "normal",                         // Determines the formula used for calculating prestige currency.
    exponent: 0.0,                          // "normal" prestige gain is (currency^exponent).
   
upgrades: {
    11: {
        title: "1 стадия",
        description: "Умножает деградацию в зависимости от сигнала",
        cost: new Decimal(1),
        effect() {
            return new Decimal(0.95).pow(player.p.points);
        },
        effectDisplay() {
            return format(this.effect()) + "x";
        },
    },
    12: {
        title: "Переход",
        description: "Открывает новый слой",
        cost: new Decimal(10),
        unlocked() {
       return Boolean(player[this.layer]?.upgrades && hasUpgrade(this.layer, 11));
    },

        onPurchase() {
            player.b.unlocked = true
        },
    },
},

doReset(resettingLayer) {
    let keptUpgrades = [];
    if (hasMilestone("b", 1) && hasUpgrade(this.layer, 11)) {
        keptUpgrades.push(11);
    }

    if (layers[resettingLayer].row > this.row) {
        layerDataReset(this.layer, []);

        if (keptUpgrades.length > 0) {
            player[this.layer].upgrades = keptUpgrades;
        }
    }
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
    symbol: "!!",
    position: 1,
    row: 1,
    color: "#ce0303",
    resource: "побочный эффект",
    baseResource: "сигнал",
    baseAmount() { 
        return player.p.points 
    },
    requires() {
    return new Decimal(10).add(
        hasMilestone("b", 3)
            ? player.b.points.div(10).floor()
            : 0
    );
},
    type: "normal",
    exponent: 0.5,


    milestones: {
    0: {
        requirementDescription: "1-ая побочка(вторая стадия)",
        mult() {
            let y = new Decimal(0);
    if (hasMilestone(this.layer, 2)) {
        y = player[this.layer].points.div(5).floor().mul(0.01);
    }

    return new Decimal(0.95).sub(y).pow(player[this.layer].points);
},
        effectDescription() {
            return "Первые побочки! Каждая побочка создаёт 0.95x к деградации (переумножаемо!): " + format(this.mult()) + "x.";
        },
        done() {
            return player[this.layer].points.gte(1);
        },
    },
   1: {
    requirementDescription: "2-ая побочка(отрицательная память)",
    effectDescription() {
        return "оставляет (1 стадию) улучшение при сбросе"
    },

    done() {
        return player.b.points.gte(2);
    },
},
2: {
    requirementDescription: "5-ая побочка (ухудшение)",
    effectDescription() {
        let y = new Decimal(0);
    if (hasMilestone(this.layer, 2)) {
        y = player.b.points.div(5).floor().mul(0.01);
    }
        return "побочки стали сильнее! Каждая 5-ая побочка уменьшает формулу стадии 2 на: " + format(y) + "-";
    },
    done() {
        return player.b.points.gte(5);
    },
},
3: {
    requirementDescription: "10-ая побочка(поход к врачу)",
    effectDescription() {
        return "Вы узнали от врача, что у вас первые симптомы! Но какие не сказал, так как подчерк неразборчив... узнает ли он?. А так же неприятный сюрприз: иммунитет просыпается..."
    },

    done() {
        return player.b.points.gte(10);
    },

    onComplete() {
            player.s.unlocked = true; 
        },
}
},

    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},

    layerShown() {
        return player[this.layer].unlocked;
    },
})

addLayer("s", {
    name: "???",
    symbol: "!!!",
    resource: "симптомы",
    startData() {
    return {
        unlocked: false,
        points: new Decimal(0),
    };
},

    color: "#940000",                       // The color for this layer, which affects many elements.            // The name of this layer's main prestige resource.
    row: 2,                                 // The row this layer is on (0 is the first row).

    baseResource: "побочка",                 // The name of the resource your prestige gain is based on.
    baseAmount() { return player.b.points },  // A function to return the current amount of baseResource.

    requires: new Decimal(11),              // The amount of the base needed to  gain 1 of the prestige currency.
                                            // Also the amount required to unlock the layer.

    type: "normal",                         // Determines the formula used for calculating prestige currency.
    exponent: 0.5,                          // "normal" prestige gain is (currency^exponent).


    gainMult() {                            // Returns your multiplier to your gain of the prestige resource.
        return new Decimal(1)               // Factor in any bonuses multiplying gain here.
    },
    gainExp() {                             // Returns your exponent to your gain of the prestige resource.
        return new Decimal(1)
    },

    layerShown() { 
     return player[this.layer].unlocked;
    },            // Returns a bool for if this layer's node should be visible in the tree.

})