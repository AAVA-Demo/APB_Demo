(function(){
'use strict';
angular.module('creditCard.management').controller('CardListController',['$scope','CardManagementService',function($scope,CardManagementService){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.init=function(){
CardManagementService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
$scope.$apply();
}).catch(function(err){
console.error('Error loading cards:',err);
vm.loading=false;
$scope.$apply();
});
};
vm.init();
}]);
})();