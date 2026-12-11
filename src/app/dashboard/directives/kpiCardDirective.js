(function(){
'use strict';
angular.module('dashboard.module').directive('kpiCard',[function(){
return{
restrict:'E',scope:{title:'@',value:'@',icon:'@'},template:'<div class="col-xs-12 col-sm-6 col-md-3 kpi-card"><div class="panel panel-primary"><div class="panel-heading"><h4>{{title}}</h4></div><div class="panel-body"><h2>{{value}}</h2></div></div></div>'
};
}]);})();