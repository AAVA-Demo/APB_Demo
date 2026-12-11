(function(){
'use strict';
angular.module('spendingAnalytics').directive('pieChart',['$timeout','CategoryService',function($timeout,CategoryService){
return{
restrict:'E',
scope:{data:'=',onSelect:'&'},
template:'<canvas id="pieChart" width="400" height="400"></canvas>',
link:function(scope,element){
var chart=null;
function renderChart(){
if(chart){
chart.destroy();
}
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var labels=scope.data.map(function(item){return item.categoryName;});
var values=scope.data.map(function(item){return item.totalAmount;});
var colors=scope.data.map(function(item){
var cat=CategoryService.getCategoryByName(item.categoryName);
return cat?cat.color:'#999';
});
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:colors}]},options:{responsive:true,maintainAspectRatio:true,onClick:function(evt,items){
if(items.length>0){
var index=items[0]._index;
scope.onSelect({category:scope.data[index]});
}
}}});
}
scope.$watch('data',function(newVal){
if(newVal&&newVal.length>0){
$timeout(renderChart,100);
}
},true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();