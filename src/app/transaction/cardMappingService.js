(function(){
'use strict';
angular.module('creditCardApp').service('CardMappingService',['$q','CardDataService',function($q,CardDataService){
this.enrichWithCardNames=function(transactions){
return CardDataService.getAllCards().then(function(cards){
var cardMap={};
angular.forEach(cards,function(c){cardMap[c.cardId]=c.cardType+' - '+c.cardNumber;});
return transactions.map(function(t){
t.cardName=cardMap[t.cardId]||'Unknown';
return t;
});
});
};
}]);
})();