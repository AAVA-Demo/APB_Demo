(function(){
'use strict';
angular.module('creditCardModule').controller('CardListController',['$scope','$location','CardDataService','NotificationService',function($scope,$location,CardDataService,NotificationService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
function loadCards(){
CardDataService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
NotificationService.showError('Failed to load credit cards');
vm.loading=false;
});
}
vm.selectCard=function(cardId){
vm.selectedCard=cardId;
$location.path('/cards/'+cardId);
};
loadCards();
}]);
})();