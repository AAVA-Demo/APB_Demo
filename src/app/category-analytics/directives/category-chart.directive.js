(function(){
'use strict';
angular.module('categoryAnalyticsModule').directive('categoryChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{chartData:'=',onDrillDown:'&'},
template:'<canvas id="categoryChart"></canvas>',
link:function(scope,element,attrs){
var chart=null;
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
function renderChart(data){
if(chart){chart.destroy();}
if(!data||!data.labels||data.labels.length===0){return;}
chart=new Chart(ctx,{
type:'doughnut',
data:data,
options:{
responsive:true,
maintainAspectRatio:false,
onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=data.labels[index];
if(scope.onDrillDown){
scope.$apply(function(){
scope.onDrillDown({category:category});
});
}
}
},
tooltips:{callbacks:{label:function(tooltipItem,data){
var label=data.labels[tooltipItem.index]||'';
var value=data.datasets[0].data[tooltipItem.index];
return label+': ₹'+value.toLocaleString();}}}
}
});
}
scope.$watch('chartData',function(newData){
if(newData){
$timeout(function(){renderChart(newData);},100);
}
},true);
scope.$on('$destroy',function(){
if(chart){chart.destroy();}
});
}
};
}]);
})();