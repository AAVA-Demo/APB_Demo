(function(){
'use strict';
angular.module('creditCardApp').controller('CardManagementController',['$routeParams','$location','creditCardDataFactory','multiCardAggregationService',function($routeParams,$location,creditCardDataFactory,multiCardAggregationService){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.cardDetails=null;
vm.aggregatedMetrics=null;
vm.loading=true;
vm.error=null;
vm.filterType='all';
vm.filteredCards=[];
vm.init=function(){
vm.loading=true;
vm.error=null;
if($routeParams.cardId){
vm.loadCardDetails($routeParams.cardId);
}else{
vm.loadAllCards();
}
};
vm.loadAllCards=function(){
creditCardDataFactory.fetchAllCards().then(function(data){
vm.cards=data;
vm.filteredCards=data;
vm.aggregatedMetrics=multiCardAggregationService.aggregateCardData(data);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
};
vm.loadCardDetails=function(cardId){
creditCardDataFactory.fetchCardDetails(cardId).then(function(data){
vm.cardDetails=data;
vm.selectedCard=data;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load card details. Please try again.';
vm.loading=false;
});
};
vm.selectCard=function(card){
$location.path('/cards/'+card.cardId);
};
vm.applyFilter=function(type){
vm.filterType=type;
vm.filteredCards=multiCardAggregationService.filterCards(vm.cards,type);
};
vm.maskCardNumber=function(cardNumber){
if(!cardNumber)return'****';
const last4=cardNumber.slice(-4);
return'**** **** **** '+last4;
};
vm.formatCurrency=function(value){
return '$'+Number(value||0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g,'$&,');
};
vm.goBack=function(){
$location.path('/cards');
};
vm.init();
}]);
})();