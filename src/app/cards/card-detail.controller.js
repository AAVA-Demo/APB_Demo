(function(){
'use strict';
angular.module('creditCardApp').controller('CardDetailController',['$scope','$routeParams','$location','CardDataService',function($scope,$routeParams,$location,CardDataService){
const vm=this;
vm.card=null;
vm.loading=true;
vm.error=null;
const cardId=$routeParams.cardId;
vm.loadCardDetails=function(){
vm.loading=true;
CardDataService.getCardDetails(cardId).then(function(card){
vm.card=card;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load card details.';
vm.loading=false;
});
};
vm.goBack=function(){
$location.path('/cards');
};
vm.maskCardNumber=function(cardNumber){
if(!cardNumber)return '****';
const last4=cardNumber.slice(-4);
return '**** **** **** '+last4;
};
vm.loadCardDetails();
}]);
})();