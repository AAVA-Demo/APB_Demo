(function(){
'use strict';
angular.module('cardManagementModule').filter('cardFilter',function(){
return function(cards,criteria){
if(!cards||!criteria){return cards;}
var filtered=cards;
if(criteria.cardType){
filtered=filtered.filter(function(card){
return card.cardType.toLowerCase()===criteria.cardType.toLowerCase();
});
}
if(criteria.minAvailableCredit>0){
filtered=filtered.filter(function(card){
return card.availableCredit>=criteria.minAvailableCredit;
});
}
return filtered;
};
});
})();