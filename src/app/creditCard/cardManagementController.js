(function(){
'use strict';
angular.module('creditCardApp').controller('CardManagementController',['$scope','CardManagementService','CardDataService',function($scope,CardManagementService,CardDataService){
var vm=this;
vm.cards=[];
vm.filteredCards=[];
vm.selectedCard=null;
vm.filterCriteria='';
vm.sortBy='cardType';
vm.loading=true;
CardDataService.getAllCards().then(function(data){
vm.cards=data;
vm.filteredCards=CardManagementService.processCards(data,vm.sortBy);
vm.loading=false;
},function(err){
vm.loading=false;
vm.error='Failed to load cards';
});
vm.applyFilter=function(){
vm.filteredCards=CardManagementService.filterCards(vm.cards,vm.filterCriteria);
};
vm.selectCard=function(card){
vm.selectedCard=card;
};
vm.sortCards=function(sortBy){
vm.sortBy=sortBy;
vm.filteredCards=CardManagementService.processCards(vm.filteredCards,sortBy);
};
}]);
})();