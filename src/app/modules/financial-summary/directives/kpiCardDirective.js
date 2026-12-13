(function(){
'use strict';
angular.module('financialSummaryModule').directive('kpiCard',[function(){
return{restrict:'E',scope:{label:'@',value:'='},template:'<div class="col-xs-12 col-sm-6 col-lg-3"><div class="panel panel-info"><div class="panel-heading"><h4>{{label}}</h4></div><div class="panel-body"><h2>{{value | currency}}</h2></div></div></div>'};
}]);
})();