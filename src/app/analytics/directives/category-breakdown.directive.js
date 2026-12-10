(function(){
'use strict';
angular.module('analyticsModule').directive('categoryBreakdown',function(){
return{restrict:'E',scope:{categories:'='},template:'<div class="category-table">'+
'<div class="category-row" ng-repeat="cat in categories">'+
'<div class="row">'+
'<div class="col-xs-6"><strong>{{cat.categoryName}}</strong></div>'+
'<div class="col-xs-3 text-right">${{cat.totalAmount | number:2}}</div>'+
'<div class="col-xs-3 text-right">{{cat.percentage}}%</div>'+
'</div>'+
'<div class="row">'+
'<div class="col-xs-12 text-muted" style="font-size:12px">{{cat.transactionCount}} transactions</div>'+
'</div>'+
'</div>'+
'</div>'};
});
})();