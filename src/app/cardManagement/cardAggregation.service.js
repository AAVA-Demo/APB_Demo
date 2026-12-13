(function(){
'use strict';
angular.module('cardManagement').factory('CardAggregationService',['$q','CreditCardDataService',function($q,CreditCardDataService){
function fetchAllCards(){
return CreditCardDataService.fetchAllCards();
}
function fetchCardById(cardId){
return CreditCardDataService.fetchCardById(cardId);
}
function compareCards(cards){
var metrics=['monthlySpend','creditLimit','currentBalance','availableCredit','utilizationRate'];
return{cards:cards,metrics:metrics};
}
return{fetchAllCards:fetchAllCards,fetchCardById:fetchCardById,compareCards:compareCards};
}]);
})();