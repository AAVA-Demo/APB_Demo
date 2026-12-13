(function(){
'use strict';
angular.module('creditCardApp').service('cardFilterService',[function(){
this.filterCards=function(cards,criteria){
if(!cards||cards.length===0)return[];
let filtered=cards;
if(criteria.activeOnly){
filtered=filtered.filter(function(card){return card.isActive;});
}
if(criteria.cardType){
filtered=filtered.filter(function(card){return card.cardType===criteria.cardType;});
}
return filtered;
};
this.sortCards=function(cards,sortBy){
if(!cards||cards.length===0)return[];
const sorted=[...cards];
if(sortBy==='creditLimit'){
sorted.sort(function(a,b){return b.creditLimit-a.creditLimit;});
}else if(sortBy==='outstanding'){
sorted.sort(function(a,b){return b.outstandingAmount-a.outstandingAmount;});
}
return sorted;
};
}]);
})();