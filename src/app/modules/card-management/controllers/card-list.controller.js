(function(){
'use strict';
angular.module('cardManagement').controller('CardListController',['$scope','$location','CardManagementService',function($scope,$location,CardManagementService){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.viewCardDetail=viewCardDetail;
function init(){
loadCards();
}
function loadCards(){
vm.loading=true;
vm.error=null;
CardManagementService.getUserCards().then(function(data){
vm.cards=data;
$scope.cards=data;
vm.loading=false;
},function(error){
vm.error='Failed to load cards. Please try again.';
vm.loading=false;
console.error('Card load error:',error);
});
}
function viewCardDetail(cardId){
$location.path('/cards/'+cardId);
}
init();
}]);
})();