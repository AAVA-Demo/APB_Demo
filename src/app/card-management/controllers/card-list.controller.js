(function(){
'use strict';
angular.module('creditCard.management').controller('CardListController',['$scope','$location','CardService',function($scope,$location,CardService){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.viewDetail=viewDetail;
function init(){
loadCards();
}
function loadCards(){
vm.loading=true;
vm.error=null;
CardService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
}
function viewDetail(cardId){
$location.path('/cards/'+cardId);
}
init();
}]);
})();