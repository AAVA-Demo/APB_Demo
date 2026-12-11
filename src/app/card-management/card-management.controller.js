(function(){
'use strict';
angular.module('app.cardManagement').controller('CardManagementController',['$scope','$state','CardService','CardComparisonService',function($scope,$state,CardService,CardComparisonService){
var vm=this;
vm.cards=[];
vm.filteredCards=[];
vm.loading=true;
vm.error=null;
vm.filterType='';
vm.goToCard=function(cardId){
$state.go('cardDetail',{cardId:cardId});
};
vm.applyFilter=function(){
if(!vm.filterType){
vm.filteredCards=vm.cards;
}else{
vm.filteredCards=vm.cards.filter(function(card){
return card.cardType===vm.filterType;
});
}
};
function init(){
vm.loading=true;
CardService.getAllCards().then(function(cards){
vm.cards=cards;
vm.filteredCards=cards;
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
console.error(error);
$scope.$apply();
});
}
init();
}]);
})();