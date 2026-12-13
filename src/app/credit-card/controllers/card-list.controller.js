(function(){
'use strict';
angular.module('creditCard.management').controller('CardListController',['$scope','$location','CardManagementService',function($scope,$location,CardManagementService){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.selectCard=function(cardId){
$location.path('/cards/'+cardId);
};
CardManagementService.getAllCards().then(function(data){
vm.cards=data;
vm.loading=false;
},function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
}]);
})();