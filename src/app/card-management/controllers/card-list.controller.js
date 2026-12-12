(function(){
'use strict';
angular.module('creditCardManagementModule').controller('CardListController',['$scope','CardService','$location',function($scope,CardService,$location){
const vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.currentPage=0;
vm.pageSize=10;
vm.init=function(){
CardService.getAllCards().then(function(data){
vm.cards=data;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
};
vm.viewCardDetails=function(cardId){
$location.path('/cards/'+cardId);
};
vm.getPageCards=function(){
const start=vm.currentPage*vm.pageSize;
return vm.cards.slice(start,start+vm.pageSize);
};
vm.nextPage=function(){
if((vm.currentPage+1)*vm.pageSize<vm.cards.length){
vm.currentPage++;
}
};
vm.prevPage=function(){
if(vm.currentPage>0){
vm.currentPage--;
}
};
vm.init();
}]);
})();