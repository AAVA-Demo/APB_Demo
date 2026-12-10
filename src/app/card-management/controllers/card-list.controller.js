(function(){
'use strict';
angular.module('creditCardManagementModule').controller('CardListController',['$scope','$location','CardManagementService','AuthFactory',function($scope,$location,CardManagementService,AuthFactory){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.selectedCard=null;
function init(){
if(!AuthFactory.isAuthenticated()){vm.error='Please log in to view your cards.';vm.loading=false;return;}
CardManagementService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
}
vm.selectCard=function(card){
vm.selectedCard=card;
};
vm.goToComparison=function(){
$location.path('/cards/comparison');
};
init();
}]);
})();