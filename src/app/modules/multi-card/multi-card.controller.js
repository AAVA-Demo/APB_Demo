(function(){
'use strict';
angular.module('creditCard.multiCard').controller('MultiCardController',['CardManagementService','CardAnalyticsService','$scope',MultiCardController]);
function MultiCardController(CardManagementService,CardAnalyticsService,$scope){
var vm=this;
vm.cards=[];
vm.filteredCards=[];
vm.selectedCard=null;
vm.cardAnalytics=null;
vm.loading=true;
vm.error=null;
vm.filterCriteria='All';
vm.loadCards=function(){
vm.loading=true;
vm.error=null;
CardManagementService.getAllCards().then(function(cards){
vm.cards=cards;
vm.applyFilter();
vm.loading=false;
},function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
};
vm.applyFilter=function(){
vm.filteredCards=CardManagementService.filterCards(vm.cards,vm.filterCriteria);
};
vm.selectCard=function(card){
vm.selectedCard=card;
vm.cardAnalytics=null;
CardAnalyticsService.getCardAnalytics(card.cardId).then(function(analytics){
vm.cardAnalytics=analytics;
},function(error){
vm.error='Failed to load card analytics.';
});
};
vm.isSelected=function(card){
return vm.selectedCard&&vm.selectedCard.cardId===card.cardId;
};
vm.loadCards();
}
})();