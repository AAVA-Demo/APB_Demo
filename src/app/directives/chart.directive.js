(function(){
'use strict';
angular.module('creditCardApp').directive('chartDirective',function(){
return{
restrict:'E',
scope:{data:'=',type:'@'},
template:'<canvas id="chart-{{$id}}"></canvas>',
link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
if(chart){chart.destroy();}
var labels=[];
var values=[];
if(scope.type==='pie'){
labels=newData.map(function(item){return item.categoryName||item.label;});
values=newData.map(function(item){return item.amount||item.value;});
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false}});
}else if(scope.type==='line'){
labels=newData.map(function(item){return item.month||item.label;});
values=newData.map(function(item){return item.totalSpend||item.value;});
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#36A2EB',fill:false}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
}
},true);
scope.$on('$destroy',function(){
if(chart){chart.destroy();}
});
}
};
});
})();