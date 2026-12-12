(function(){
'use strict';
angular.module('creditCardModule').controller('CardManagementController',['$scope','$location','CardDetailsService','AuthFactory',function($scope,$location,CardDetailsService,AuthFactory){
const vm=this;
vm.cards=[];
vm.isLoading=false;
vm.error=null;
vm.loadCards=function(){
if(!AuthFactory.isAuthenticated()){
vm.error='Please login to view your cards.';
return;
}
vm.isLoading=true;
vm.error=null;
CardDetailsService.getAllCards().then(function(cards){
vm.cards=cards;
vm.isLoading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load cards. Please try again.';
vm.isLoading=false;
$scope.$apply();
});
};
vm.selectCard=function(cardId){
$location.path('/cards/'+cardId);
};
vm.init=function(){
vm.loadCards();
};
vm.init();
}]);
})();