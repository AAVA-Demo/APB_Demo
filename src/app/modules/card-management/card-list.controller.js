(function(){
'use strict';
angular.module('cardManagement').controller('CardListController',['$scope','CardManagementService','AuthService','$location',function($scope,CardManagementService,AuthService,$location){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
function init(){
AuthService.validateUser().then(function(){
CardManagementService.getAllUserCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
},function(error){
vm.error='Authentication failed. Please log in.';
vm.loading=false;
});
}
init();
vm.selectCard=function(cardId){
$location.path('/cards/'+cardId);
};
vm.refresh=function(){
CardManagementService.clearCache();
vm.loading=true;
init();
};
}]);
})();