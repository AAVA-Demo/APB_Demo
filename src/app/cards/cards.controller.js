(function(){
'use strict';
angular.module('cardsModule').controller('CardsController',['$scope','$location','UserProfileService','CreditCardDataRepository','CardAggregationFactory',function($scope,$location,UserProfileService,CreditCardDataRepository,CardAggregationFactory){
var vm=this;
vm.loading=true;
vm.error=null;
vm.cards=[];
vm.aggregatedMetrics={};
vm.selectedCard=null;
vm.selectCard=function(card){
vm.selectedCard=card;
$location.path('/card/'+card.cardId);
};
vm.isSelected=function(card){
return vm.selectedCard&&vm.selectedCard.cardId===card.cardId;
};
vm.loadCards=function(){
vm.loading=true;
vm.error=null;
UserProfileService.fetchProfile().then(function(profile){
return CreditCardDataRepository.fetchCards(profile.linkedCards);
}).then(function(cards){
vm.cards=cards;
vm.aggregatedMetrics=CardAggregationFactory.aggregateMetrics(cards);
vm.loading=false;
},function(err){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
};
vm.loadCards();
}]);
})();