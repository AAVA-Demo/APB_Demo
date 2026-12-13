(function(){
'use strict';
angular.module('cardsModule').controller('CardNavigationController',['$scope','$stateParams','CardManagementService',function($scope,$stateParams,CardManagementService){
var vm=this;
vm.card=null;
vm.isLoading=true;
vm.errorMessage='';
vm.init=function(){
var cardId=$stateParams.cardId;
CardManagementService.getCardDetails(cardId).then(function(card){
vm.card=card;
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to load card details. Please try again.';
vm.isLoading=false;
});
};
vm.init();
}]);
})();