(function(){
'use strict';
angular.module('transactionManagement').directive('transactionPagination',transactionPagination);
function transactionPagination(){
return{restrict:'E',scope:{currentPage:'=',totalItems:'=',pageSize:'=',onNext:'&',onPrev:'&'},template:'<div class="pagination-controls"><button class="btn btn-default" ng-click="prevPage()" ng-disabled="currentPage===1">Previous</button> <span>Page {{currentPage}} of {{totalPages()}}</span> <button class="btn btn-default" ng-click="nextPage()" ng-disabled="currentPage>=totalPages()">Next</button></div>',link:function(scope){
scope.totalPages=function(){
return Math.ceil(scope.totalItems/scope.pageSize);
};
scope.nextPage=function(){
scope.onNext();
};
scope.prevPage=function(){
scope.onPrev();
};
}};
}
})();