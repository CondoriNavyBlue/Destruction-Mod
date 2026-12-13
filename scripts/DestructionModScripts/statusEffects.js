const GlobalData = require("DestructionModScripts/GlobalData");

const Destructed = extend(StatusEffect,"Destructed",{
    localizedName: "destructed",
    color: Color.valueOf("ff0000"),
    effect: Fx.flakExplosion,
    effectChance: 0.15,
    update(unit, entry){
        if(!Vars.headless && this.effect != Fx.none && Mathf.chanceDelta(this.effectChance) && !unit.inFogTo(Vars.player.team())){
            Tmp.v1.rnd(Mathf.range(unit.type.hitSize/2));
            this.effect.at(unit.x + Tmp.v1.x, unit.y + Tmp.v1.y, 0, this.color, this.parentizeEffect ? unit : null);
            unit.damage(0);
        }
        unit.health-=1000/60*Time.delta;
        unit.speedMultiplier *= 0.5;
        unit.healthMultiplier *= 0.5;
        unit.damageMultiplier *= 0.5;
        unit.reloadMultiplier *= 0.5;
        
    },
    setStats(){
        this.super$setStats();
        this.stats.addMultModifier(extend(Stat, "Damage Multiplier", {localized(){return "Damage Multiplier";}}), 0.5);
        this.stats.addMultModifier(extend(Stat, "Health Multiplier", {localized(){return "Health Multiplier";}}), 0.5);
        this.stats.addMultModifier(extend(Stat, "Speed Multiplier", {localized(){return "Speed Multiplier";}}), 0.5);
        this.stats.addMultModifier(extend(Stat, "Reload Multiplier", {localized(){return "Reload Multiplier";}}), 0.5);
        this.stats.add(extend(Stat, "Damage", {localized(){return "Damage";}}), 1000, StatUnit.perSecond);
    },
    applied(unit, time, ext){
        this.super$applied(unit, time, ext);
        let data = GlobalData.destructedtime;
        if(data.get(unit) == null && unit != null){
            unit.health -= 10000;
            data.put(unit, Time.time);
        }
    },
    onRemoved(unit){
        let data = GlobalData.destructedtime;
        if(data.get(unit) != null && unit != null){
            let time = (Time.time-data.get(unit))/60;
            time = Math.max(Math.min(15,time), 0.001);
            unit.health -= 100/3*time*(time+5);
            data.remove(unit);
        }
    }
});

const MiniElectrified = extend(StatusEffect, "MiniElectrified", {
    localizedName: "mini electrified",
    color: Color.valueOf("ed655a"),
    speedMultiplier: 0.85,
    reloadMultiplier: 0.75,
    effectChance: 0.15,
    effect: extend(Effect, 40, e => {
        Draw.color(Color.valueOf("ed655a"));
        Angles.randLenVectors(e.id, 2, 1 + e.fin() * 2, (x, y) => {
            Fill.square(e.x + x, e.y + y, e.fslope() * 1.1, 45);
        });
    }, {followParent: true, rotWithParent: true})
});

const Blessing = extend(StatusEffect, "Blessing", {
    localizedName: "blessing",
    color: Color.valueOf("ed655a"),
    healthMultiplier: 1.5,
    damage: -500/60,
    draw(unit){
        this.super$draw(unit);
        Draw.z(109);
        Draw.color(Color.valueOf("ffffff80"));
        Lines.stroke(2);
        Lines.poly(unit.x, unit.y, 6, unit.hitSize*0.7, Time.time);
    }
});

const Boosting = extend(StatusEffect, "Boosting", {
    localizedName: "boosting",
    color: Color.valueOf("ed655a"),
    damageMultiplier: 1.25,
    speedMultiplier: 1.25,
    reloadMultiplier: 1.25,
    draw(unit){
        this.super$draw(unit);
        Draw.z(109);
        Draw.color(Color.valueOf("ff404080"));
        Lines.stroke(2);
        Lines.poly(unit.x, unit.y, 6, unit.hitSize*0.7, -Time.time);
    }
});

module.exports = {
    destructed: Destructed,
    miniElectrified: MiniElectrified,
    blessing: Blessing,
    boosting: Boosting
}