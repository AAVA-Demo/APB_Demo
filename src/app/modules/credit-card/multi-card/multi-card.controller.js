(function(){
'use strict';
angular.module('creditCard.multiCard').controller('MultiCardController',['$scope','CardManagementService','CardAnalyticsFactory',function($scope,CardManagementService,CardAnalyticsFactory){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.cardAnalytics=null;
vm.isLoading=true;
vm.selectCard=selectCard;
function init(){
CardManagementService.getAllCards().then(function(portfolio){
vm.cards=portfolio.cards;
vm.totalCreditLimit=portfolio.totalCreditLimit;
vm.totalAvailableCredit=portfolio.totalAvailableCredit;
vm.totalOutstanding=portfolio.totalOutstanding;
vm.isLoading=false;
}).catch(function(error){
console.error('Failed to load cards',error);
vm.isLoading=false;
});}
function selectCard(cardId){
vm.selectedCard=vm.cards.find(function(c){return c.cardId===cardId;});
CardAnalyticsFactory.getCardAnalytics(cardId).then(function(analytics){
vm.cardAnalytics=analytics;
}).catch(function(error){
console.error('Failed to load card analytics',error);
});}
init();
}]);
})();