(function(){
'use strict';
angular.module('app.cardManagement')
.controller('CardManagementController',['$scope','$routeParams','$location','CardManagementService','SpendAnalysisService','CardComparisonService','CreditCardRepositoryService',function($scope,$routeParams,$location,CardManagementService,SpendAnalysisService,CardComparisonService,CreditCardRepositoryService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.monthlyTrends=null;
vm.loading=true;
vm.error=null;
vm.isDetailView=false;
function init(){
if($routeParams.cardId){
vm.isDetailView=true;
loadCardDetail($routeParams.cardId);
}else{
loadCards();
}
}
function loadCards(){
vm.loading=true;
vm.error=null;
CardManagementService.getUserCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
}
function loadCardDetail(cardId){
vm.loading=true;
vm.error=null;
CreditCardRepositoryService.fetchCardById(cardId).then(function(card){
vm.selectedCard=card;
return SpendAnalysisService.getMonthlyTrends(cardId);
}).then(function(trends){
vm.monthlyTrends=trends;
vm.loading=false;
},function(error){
vm.error='Failed to load card details. Please try again.';
vm.loading=false;
});
}
vm.viewCardDetail=function(cardId){
$location.path('/cards/'+cardId);
};
vm.backToList=function(){
$location.path('/cards');
};
init();
}]);
})();