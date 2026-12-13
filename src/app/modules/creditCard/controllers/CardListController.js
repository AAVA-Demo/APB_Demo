(function(){
'use strict';
angular.module('creditCardModule').controller('CardListController',['CardManagementService','$scope','NotificationService',function(CardManagementService,$scope,NotificationService){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.init=function(){
CardManagementService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.loading=false;
NotificationService.showError('Failed to load credit cards');
$scope.$apply();
});
CardManagementService.startAutoRefresh();
};
vm.init();
}]);
})();