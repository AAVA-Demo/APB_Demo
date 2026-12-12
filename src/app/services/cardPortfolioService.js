(function(){
'use strict';
angular.module('creditCardApp').factory('cardPortfolioService',['$http','$q','creditCardDataService',function($http,$q,creditCardDataService){
function getCards(){
return creditCardDataService.getCardsSummary().then(function(data){
var cards=data.cards||[];
var portfolio={
userId:data.userId,
cards:cards,
totalCreditLimit:cards.reduce(function(sum,card){return sum+(card.creditLimit||0);},0),
totalAvailableCredit:cards.reduce(function(sum,card){return sum+(card.availableCredit||0);},0),
totalOutstanding:cards.reduce(function(sum,card){return sum+(card.currentBalance||0);},0)
};
return portfolio;
});
}
return{
getCards:getCards
};
}]);
})();