(function(){
'use strict';
angular.module('cardManagement').controller('CardDetailController',['$scope','$routeParams','$location','CardManagementService',function($scope,$routeParams,$location,CardManagementService){
var vm=this;
vm.card=null;
vm.spendSummary=null;
vm.loading=true;
vm.error=null;
vm.goBack=goBack;
function init(){
var cardId=$routeParams.cardId;
if(!cardId){
$location.path('/cards');
return;
}
loadCardDetails(cardId);
}
function loadCardDetails(cardId){
vm.loading=true;
vm.error=null;
CardManagementService.getCardDetails(cardId).then(function(data){
vm.card=data.card;
vm.spendSummary=data.spendSummary;
$scope.card=data.card;
$scope.spendSummary=data.spendSummary;
vm.loading=false;
},function(error){
vm.error='Failed to load card details.';
vm.loading=false;
console.error('Card detail error:',error);
});
}
function goBack(){
$location.path('/cards');
}
init();
}]);
})();