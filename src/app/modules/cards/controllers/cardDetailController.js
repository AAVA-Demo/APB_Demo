(function(){
'use strict';
angular.module('cardManagementModule').controller('CardDetailController',['CardManagementService','$routeParams','$scope',function(CardManagementService,$routeParams,$scope){
const vm=this;
vm.card=null;
vm.loading=true;
vm.error=null;
const cardId=$routeParams.id;
vm.loadCard=function(){
vm.loading=true;
vm.error=null;
CardManagementService.getCardById(cardId).then(function(card){
vm.card=card;
vm.loading=false;
},function(err){
vm.error='Failed to load card details. Please try again.';
vm.loading=false;
});
};
vm.loadCard();
}]);
})();