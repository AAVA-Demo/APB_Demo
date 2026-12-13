(function(){
'use strict';
angular.module('creditCard.multiCard').controller('MultiCardController',['$scope','$rootScope','CreditCardDataFactory','UserProfileService','AuthService',function($scope,$rootScope,CreditCardDataFactory,UserProfileService,AuthService){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.init=function(){
var userId=AuthService.getUserId();
UserProfileService.getUserCards(userId).then(function(cardIds){
return CreditCardDataFactory.fetchMultipleCards(cardIds);
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load cards';
vm.loading=false;
$scope.$apply();
});
};
vm.init();
}]);
})();