(function(){
'use strict';
class CardManagementController{
constructor($scope,$filter,CardDataService){
var vm=this;
vm.cards=[];
vm.filteredCards=[];
vm.loading=true;
vm.error=null;
vm.selectedCard=null;
vm.filterText='';
CardDataService.getAllCards().then(function(portfolio){
vm.cards=portfolio.cards||[];
vm.filteredCards=vm.cards;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load credit cards';
vm.loading=false;
});
vm.applyFilter=function(){
if(!vm.filterText){
vm.filteredCards=vm.cards;
}else{
vm.filteredCards=$filter('filter')(vm.cards,{cardType:vm.filterText});
}
};
vm.selectCard=function(card){
vm.selectedCard=card;
};
}
}
CardManagementController.$inject=['$scope','$filter','CardDataService'];
angular.module('creditCard.multiCard').controller('CardManagementController',CardManagementController);
})();