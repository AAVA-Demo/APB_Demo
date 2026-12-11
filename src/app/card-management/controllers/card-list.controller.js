(function(){
'use strict';
angular.module('cardManagement')
.controller('CardListController',['$scope','$location','CardManagementService','AuthFactory','NotificationService',function($scope,$location,CardManagementService,AuthFactory,NotificationService){
var vm=this;
vm.cards=[];
vm.selectedCards=[];
vm.loading=true;
vm.error=null;
vm.toggleCardSelection=function(card){
var idx=vm.selectedCards.indexOf(card.cardId);
if(idx>-1){
vm.selectedCards.splice(idx,1);
}else{
vm.selectedCards.push(card.cardId);
}
};
vm.isCardSelected=function(card){
return vm.selectedCards.indexOf(card.cardId)>-1;
};
vm.compareCards=function(){
if(vm.selectedCards.length<2){
NotificationService.showError('Please select at least 2 cards to compare');
return;
}
$location.path('/comparison').search({cardIds:vm.selectedCards.join(',')});
};
function loadCards(){
vm.loading=true;
vm.error=null;
AuthFactory.validateSession().then(function(){
return CardManagementService.getAllCards();
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load cards';
vm.loading=false;
NotificationService.showError(vm.error);
});
}
loadCards();
}]);
})();