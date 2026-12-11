(function(){
'use strict';
angular.module('creditCardModule').controller('CardDetailController',['$scope','CardManagementService','$routeParams','$location',function($scope,CardManagementService,$routeParams,$location){
const vm=this;
vm.loading=true;
vm.error=null;
vm.card=null;
vm.goBack=function(){
$location.path('/cards');
};
const cardId=$routeParams.cardId;
CardManagementService.getCardById(cardId).then(function(card){
vm.card=card;
vm.loading=false;
},function(error){
vm.error='Failed to load card details';
vm.loading=false;
});
}]);
})();