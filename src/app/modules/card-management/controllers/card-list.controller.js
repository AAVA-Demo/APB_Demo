(function(){
'use strict';
angular.module('creditCardApp.cardManagement')
.controller('CardListController',['$scope','$location','CardManagementService',function($scope,$location,CardManagementService){
$scope.cards=[];
$scope.loading=true;
$scope.error=null;
$scope.selectedCardId=null;
CardManagementService.loadUserCards().then(function(cards){
$scope.cards=cards;
$scope.loading=false;
},function(err){
$scope.error='Failed to load credit cards. Please try again.';
$scope.loading=false;
});
$scope.selectCard=function(cardId){
$scope.selectedCardId=cardId;
CardManagementService.selectCard(cardId);
$location.path('/cards/'+cardId);
};
$scope.getStatusClass=function(status){
if(!status)return'';
var statusLower=status.toLowerCase();
if(statusLower==='active')return'status-active';
if(statusLower==='blocked')return'status-blocked';
if(statusLower==='expired')return'status-expired';
return'';
};
}]);
})();