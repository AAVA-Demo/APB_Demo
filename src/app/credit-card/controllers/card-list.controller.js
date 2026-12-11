(function(){
'use strict';
angular.module('creditCardModule').controller('CardListController',['$scope','CardManagementService','$location',function($scope,CardManagementService,$location){
const vm=this;
vm.loading=true;
vm.error=null;
vm.cards=[];
vm.selectCard=function(cardId){
$location.path('/cards/'+cardId);
};
CardManagementService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
});
}]);
})();