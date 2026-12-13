(function(){
'use strict';
angular.module('cardManagement').controller('CardListController',['$scope','CreditCardRepositoryService','AuthService',function($scope,CreditCardRepositoryService,AuthService){
const vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
function init(){
CreditCardRepositoryService.getUserCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
console.error('Card list error:',error);
});
}
init();
}]);
})();