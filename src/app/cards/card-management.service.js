(function(){
'use strict';
angular.module('multiCardModule').service('CardManagementService',['UserProfileFactory','CardAggregationService','CardSpendAnalysisService','$q',function(UserProfileFactory,CardAggregationService,CardSpendAnalysisService,$q){
var self=this;
self.getUserCards=function(userId){
return UserProfileFactory.getUserProfile(userId).then(function(userProfile){
var cardIds=userProfile.cardIds||[];
return CardAggregationService.aggregateCardData(cardIds);
}).then(function(cards){
return CardSpendAnalysisService.calculateCardSpend(cards);
}).then(function(cardsWithSpend){
var portfolio={
userId:userId,
cards:cardsWithSpend,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0,
cardCount:cardsWithSpend.length
};
cardsWithSpend.forEach(function(card){
portfolio.totalCreditLimit+=card.creditLimit||0;
portfolio.totalAvailableCredit+=card.availableCredit||0;
portfolio.totalOutstanding+=card.outstandingAmount||0;
});
return portfolio;
}).catch(function(error){
return $q.reject(error);
});
};
}]);
})();