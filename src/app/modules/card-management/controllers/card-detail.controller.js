(function(){
'use strict';
angular.module('creditCardApp.cardManagement')
.controller('CardDetailController',['$scope','$routeParams','$location','CardManagementService',function($scope,$routeParams,$location,CardManagementService){
$scope.card=null;
$scope.loading=true;
$scope.error=null;
var cardId=$routeParams.cardId;
CardManagementService.getCardById(cardId).then(function(card){
if(card){
$scope.card=card;
$scope.loading=false;
}else{
$scope.error='Card not found.';
$scope.loading=false;
}
},function(err){
$scope.error='Failed to load card details.';
$scope.loading=false;
});
$scope.goBack=function(){
$location.path('/cards');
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