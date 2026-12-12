(function(){
'use strict';
angular.module('cardManagement').controller('CardDetailController',['$scope','CardManagementService','$routeParams','$location',function($scope,CardManagementService,$routeParams,$location){
var vm=this;
vm.card=null;
vm.loading=true;
vm.error=null;
var cardId=$routeParams.cardId;
CardManagementService.getCardById(cardId).then(function(card){
vm.card=card;
vm.loading=false;
},function(error){
vm.error='Card not found or failed to load.';
vm.loading=false;
});
vm.goBack=function(){
$location.path('/cards');
};
}]);
})();