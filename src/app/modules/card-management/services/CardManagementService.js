(function(){
'use strict';
angular.module('multiCardManagement').service('CardManagementService',CardManagementService);
CardManagementService.$inject=['UserProfileService','CardRepositoryService','CardAnalyticsService','$q'];
function CardManagementService(UserProfileService,CardRepositoryService,CardAnalyticsService,$q){
var vm=this;
vm.loadAllCards=function(){
return UserProfileService.getUserProfile().then(function(profile){
return CardRepositoryService.getCardsByIds(profile.linkedCardIds).then(function(cards){
var cardsWithMetrics=CardAnalyticsService.calculateUtilization(cards);
var aggregateCreditLimit=cards.reduce(function(sum,c){return sum+c.totalCreditLimit;},0);
var aggregateAvailableCredit=cards.reduce(function(sum,c){return sum+c.availableCredit;},0);
var totalOutstanding=cards.reduce(function(sum,c){return sum+c.outstandingAmount;},0);
return{cards:cardsWithMetrics,totalCards:cardsWithMetrics.length,aggregateCreditLimit:aggregateCreditLimit,aggregateAvailableCredit:aggregateAvailableCredit,totalOutstanding:totalOutstanding,activeCardId:profile.defaultCardId};
});
});
};
}
})();