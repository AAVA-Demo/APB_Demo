(function(){
'use strict';
angular.module('transactionManagement').directive('transactionTable',transactionTable);
function transactionTable(){
return{restrict:'E',scope:{transactions:'='},templateUrl:'src/app/transactions/directives/transactionTable.template.html',link:function(scope,element,attrs){
scope.sortField=null;
scope.sortReverse=false;
scope.sortBy=function(field){
if(scope.sortField===field){
scope.sortReverse=!scope.sortReverse;
}else{
scope.sortField=field;
scope.sortReverse=false;
}
};
}};
}
})();