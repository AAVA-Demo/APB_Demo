(function(){
'use strict';
angular.module('cardManagement').controller('CardDetailController',['$scope','$routeParams','CardAnalyticsService','CreditCardRepositoryService',function($scope,$routeParams,CardAnalyticsService,CreditCardRepositoryService){
const vm=this;
vm.cardId=$routeParams.cardId;
vm.card=null;
vm.analytics=null;
vm.loading=true;
vm.error=null;
function init(){
CreditCardRepositoryService.getUserCards().then(function(cards){
vm.card=cards.find(c=>c.cardId===vm.cardId);
if(!vm.card){
vm.error='Card not found.';
vm.loading=false;
return;
}
return CardAnalyticsService.getCardSpendAnalysis(vm.cardId);
}).then(function(analytics){
if(analytics){
vm.analytics=analytics;
}
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load card details. Please try again.';
vm.loading=false;
console.error('Card detail error:',error);
});
}
init();
}]);
})();