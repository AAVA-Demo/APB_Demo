(function(){
'use strict';
angular.module('dashboardModule').directive('kpiCard',[function(){
return{
restrict:'E',
scope:{title:'@',value:'@',icon:'@'},
template:'<div class="col-xs-12 col-sm-6 col-md-3"><div class="panel panel-primary"><div class="panel-heading"><h3 class="panel-title"><span class="glyphicon {{icon}}"></span> {{title}}</h3></div><div class="panel-body"><h2>{{value}}</h2></div></div></div>'
};
}]);
})();