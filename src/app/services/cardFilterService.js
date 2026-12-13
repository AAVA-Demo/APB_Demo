(function(){
'use strict';
angular.module('creditCardApp').service('cardFilterService',[function(){
this.filterCards=function(cards,criteria){
if(!cards||cards.length===0)return[];
let filtered=cards;
if(criteria.cardTypes&&criteria.cardTypes.length>0){
filtered=filtered.filter(card=>criteria.cardTypes.includes(card.cardType));
}
if(criteria.issuers&&criteria.issuers.length>0){
filtered=filtered.filter(card=>criteria.issuers.includes(card.issuer));
}
if(criteria.statuses&&criteria.statuses.length>0){
filtered=filtered.filter(card=>criteria.statuses.includes(card.status));
}
return filtered;
};
}]);
})();