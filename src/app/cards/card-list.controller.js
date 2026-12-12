(function(){
'use strict';
angular.module('creditCardApp').controller('CardListController',['$scope','$location','CardDataService',function($scope,$location,CardDataService){
const vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.loadCards=function(){
vm.loading=true;
CardDataService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load credit cards.';
vm.loading=false;
});
};
vm.viewCardDetails=function(cardId){
$location.path('/cards/'+cardId);
};
vm.maskCardNumber=function(cardNumber){
if(!cardNumber)return '****';
const last4=cardNumber.slice(-4);
return '**** **** **** '+last4;
};
vm.loadCards();
}]);
})();